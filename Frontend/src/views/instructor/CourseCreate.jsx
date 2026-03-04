import { useState, useEffect, useContext } from 'react'
import moment from 'moment'
import Sidebar from './Partials/Sidebar'
import Header from './Partials/Header'
import BaseHeader from '../partials/BaseHeader'
import BaseFooter from '../partials/BaseFooter'
import { Link } from 'react-router-dom';

import useAxios from '../../utils/useAxios';
import UserData from '../plugin/UserData';
import { CKEditor } from '@ckeditor/ckeditor5-react'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import Swal from 'sweetalert2'


function CourseCreate() {
  const [course, setCourse] = useState({
    category: "",
    file: "",
    image: "",
    title: "",
    description: "",
    price: "",
    language:"",
    level: "",
    teacher_course_status: ""
  })
  const [category, setCategory] = useState([])
  const [progress, setProgress] = useState(0)
  const [ckEditorData, setCkEditorData] = useState("")
  const [variants, setVariants] = useState([
    {
      title: "",
      items: [{title: "", description: "", file: "", preview: false}]
    }
  ])
  const fetchRequiredDetails = ()=> {
    useAxios().get(`course/category/`).then((res) => {
      setCategory(res.data)
      console.log(res.data)
    })
  }

  const handleCourseInputChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.type === "checkbox" ? e.target.checked: e.target.value
    })
  }

  const handleCkEditorChange = (event, editor) =>{
    const data = editor.getData()
    setCkEditorData(data)
  }

  const handleCourseImageChange = (event) => {
    const file = event.target.files[0]
    if (file){
      const reader = new FileReader()
      reader.onloadend = () =>{
        setCourse({
          ...course,
          image: {
            file: event.target.files[0],
            preview: reader.result
          }
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCourseIntroVideoChange = () => {
    setCourse({
      ...course,
      [e.target.name]: e.target.files[0]
    })
  }

  const handleVariantChange = (index, propertyName, value) => {
    const updateVariants = [...variants]
    updateVariants[index][propertyName] = value
    setVariants(updateVariants)
  }
  
  const handleItemChange = (variantIndex, itemIndex, propertyName, value, type) => {
    const updateVariants = [...variants]
    updateVariants[variantIndex].items[itemIndex][propertyName] = value
    setVariants(updateVariants)
  }

  const addVariant = () => {
    setVariants([
      ...variants,
      {
        title: "",
        items: [{title: "", description: "", file: "", preview: false}],
      },
    ])
  }

  const removeVariant = (index) => {
    const updateVariants = [...variants]
    updateVariants.splice(index, 1)
    setVariants(updateVariants) 
  }

  const addItem = (varintIndex) => {
    const updateVariants = [...variants]
     updateVariants[varintIndex].items.push({
      title:"",
      description: "",
      file: "",
      preview: false
     })
     setVariants(updateVariants)
  }

  const removeItem = (variantIndex, itemIndex) => {
    const updateVariants = [...variants]
    updateVariants[variantIndex].items.splice(itemIndex, 1)
    setVariants(updateVariants)
  }

  const handleSubmit = async(e) =>{
    e.preventDefault()
    console.log(course, "courseee in the image")
    const formdata = new FormData()
    formdata.append("title", course.title)
    formdata.append("description", ckEditorData)
    formdata.append("image", course.image.file)
    formdata.append("category", course.category)
    formdata.append("price", course.price)
    formdata.append("level", course.level)
    formdata.append("language", course.language)
    formdata.append("teacher", parseInt(UserData()?.teacher_id))

    if (course.file != null || course.file !== "") {
      formdata.append("file", course.file || "")
    }

    variants.forEach((variant, vIndex)=>{
      Object.entries(variant).forEach(([key, value])=>{
        formdata.append(`variants[${vIndex}][variant_${key}]`, String(value))
      })

      variant.items.forEach((item, iIndex)=>{
        Object.entries(item).forEach(([itemKey, itemValue])=>{
          console.log(itemKey, itemValue, "key-value pair of each item")
          formdata.append(`variants[${vIndex}][items][${iIndex}][${itemKey}]`, itemValue)
        })
      })
    })

    await useAxios().post(`teacher/course-create/`, formdata).then((res)=> {
      console.log(res.data)
      Swal.fire({
        icon:'success',
        title: "Course Created Successfully"
      })
    })
  }

  useEffect(()=>{
    fetchRequiredDetails()
  }, [])
  return (
    <>
      <BaseHeader />

      <section className="pt-5 pb-5">
        <div className="container">
          {/* Header Here */}
          <Header />
          <div className="row mt-0 mt-md-4">
            {/* Sidebar Here */}
            <Sidebar />
            <form className="col-lg-9 col-md-8 col-12" onSubmit={handleSubmit}>
              <>
                <section className="py-4 py-lg-6 bg-primary rounded-3">
                  <div className="container">
                    <div className="row">
                      <div className="offset-lg-1 col-lg-10 col-md-12 col-12">
                        <div className="d-lg-flex align-items-center justify-content-between">
                          {/* Content */}
                          <div className="mb-4 mb-lg-0">
                            <h1 className="text-white mb-1">Add New Course</h1>
                            <p className="mb-0 text-white lead">
                              Just fill the form and create your courses.
                            </p>
                          </div>
                          <div>
                            <Link to="/instructor/courses/" className="btn" style={{ backgroundColor: "white" }}> <i className='fas fa-arrow-left'></i> Back to Course</Link>
                            <a href="instructor-courses.html" className="btn btn-dark ms-2">Save <i className='fas fa-check-circle'></i></a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                <section className="pb-8 mt-5">
                  <div className="card mb-3">

                    {/* Basic Info Section */}
                    <div className="card-header border-bottom px-4 py-3">
                      <h4 className="mb-0">Basic Information</h4>
                    </div>
                    <div className="card-body">
                      <label htmlFor="courseTHumbnail" className="form-label">Thumbnail Preview</label>
                      <img style={{ width: "100%", height: "330px", objectFit: "cover", borderRadius: "10px" }} className='mb-4' src={course?.image.preview || "https://www.eclosio.ong/wp-content/uploads/2018/08/default.png "} alt="" />
                      <div className="mb-3">
                        <label htmlFor="courseTHumbnail" className="form-label">Course Thumbnail</label>
                        <input
                          id="courseTHumbnail"
                          className="form-control"
                          type="file"
                          name='image'
                          onChange={handleCourseImageChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="courseTitle" className="form-label">
                          Intro Video
                        </label>
                        <input
                          id="introvideo"
                          className="form-control"
                          type="file"
                          name='file'
                          onChange={handleCourseIntroVideoChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="courseTitle" className="form-label">
                          Title
                        </label>
                        <input
                          id="courseTitle"
                          className="form-control"
                          type="text"
                          placeholder=""
                          name='title'
                          onChange={handleCourseInputChange}
                        />
                        <small>Write a 60 character course title.</small>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Courses category</label>
                        <select className="form-select" name='category' onChange={handleCourseInputChange}>
                          <option value="">-------------</option>
                          {category?.map((ct, index) => (
                            <option key={index} value={ct.id}>{ct.title}</option>
                          ))}
                        </select>
                        <small>
                          Help people find your courses by choosing categories
                          that represent your course.
                        </small>
                      </div>
                      <div className="mb-3">
                        <option value="">-------------</option>
                        <select className="form-select" name='level' onChange={handleCourseInputChange}>
                          <option value="">Select level</option>
                          <option value="Beginner">Beginner</option>
                          <option value="Intermidate">Intermidate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <option value="">-------------</option>
                        <select className="form-select" name='language' onChange={handleCourseInputChange}>
                          <option value="">Select language</option>
                          <option value="English">English</option>
                          <option value="Spanish">Spanish</option>
                          <option value="French">French</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Course Description</label>
                        <CKEditor 
                        editor={ClassicEditor}
                        data={ckEditorData}
                        onChange={handleCkEditorChange}
                        name="description"
                        value={course.description || " "}
                        />
                        <small>A brief summary of your courses.</small>
                      </div>
                      <label htmlFor="price" className="form-label">
                        Price
                      </label>
                      <input
                        id="price"
                        className="form-control"
                        type="number"
                        // placeholder="$20.99"
                        name='price'
                        onChange={handleCourseInputChange}
                      />
                    </div>


                    {/* Curriculum Section */}
                    <div className="card-header border-bottom px-4 py-3">
                      <h4 className="mb-0">Curriculum</h4>
                    </div>
                    <div className="card-body ">
                      {variants?.map((v, vIndex) => (
                        <div className='border p-2 rounded-3 mb-3' style={{ backgroundColor: "#ededed" }}>
                          <div className="d-flex mb-4">
                            <input
                              type="text"
                              placeholder="Section Name"
                              required
                              className='form-control'
                              onChange={(e) => handleVariantChange(vIndex, 'title', e.target.value)}
                            />
                            <button className='btn btn-danger ms-2' type='button' onClick={(e)=>removeVariant(vIndex)}><i className='fas fa-trash'></i></button>
                          </div>
                          {v.items.map((item, iIndex) => (
                            <div className=' mb-2 mt-2 shadow p-2 rounded-3 ' style={{ border: "1px #bdbdbd solid" }}>
                            <input
                              type="text"
                              placeholder="Lesson Title"
                              className='form-control me-1 mt-2'
                              name='title'
                              onChange={(e)=>handleItemChange(vIndex, iIndex, 'title', e.target.value, e.target.type)}
                            />
                            <textarea name="description" id="" cols="30" className='form-control mt-2' 
                            placeholder='Lesson Description' 
                            rows="4"
                            onChange={(e)=>handleItemChange(vIndex, iIndex, 'description', e.target.value, e.target.type)}
                            ></textarea>
                            <div className="row d-flex align-items-center">
                              <div className="col-lg-8">
                                <input
                                  type="file"
                                  placeholder="Item Price"
                                  className="form-control me-1 mt-2"
                                  name="file"
                                  onChange={(e)=>handleItemChange(vIndex, iIndex, 'file', e.target.files[0], e.target.type)}
                                />
                              </div>
                              <div className="col-lg-4">
                                <label htmlFor={`checkbox${1}`}>
                                  Preview
                                </label>
                                <input
                                  type="checkbox"
                                  className="form-check-input ms-2"
                                  name="preview"
                                  id={`checkbox${1}`}
                                  onChange={(e)=>handleItemChange(vIndex, iIndex, 'preview', e.target.checked, e.target.type)}
                                />
                              </div>
                            </div>
                            <button className='btn btn-sm btn-outline-danger me-2 mt-2' type='button' onClick={()=> removeItem(vIndex, iIndex)}>Delete Lesson <i className='fas fa-trash'></i></button>
                          </div>
                          ))}
                          <button className='btn btn-sm btn-primary mt-2' type='button' onClick={(e)=>addItem(vIndex)}>+ Add Lesson</button>
                        </div>
                      ))}
                      <button className='btn btn-sm btn-secondary w-100 mt-2' type='button' onClick={addVariant}>+ New Section</button>
                    </div>

                  </div>
                    <button className='btn btn-lg btn-success w-100 mt-2' type='submit'>Create Course <i className='fas fa-check-circle'></i></button>
                </section>
              </>

            </form>

          </div>
        </div>
      </section>

      <BaseFooter />
    </>
  )
}

export default CourseCreate
